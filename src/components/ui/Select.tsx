import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  label: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
};

/** Select-only combobox: focus stays on the trigger while options are explored. */
export function Select({
  label,
  value,
  options,
  onChange,
  className = "",
  disabled = false,
  placeholder = "Choose an option",
}: SelectProps) {
  const id = useId();
  const listId = `${id}-list`;
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    maxHeight: 320,
    transform: "",
  });
  const selected = options.findIndex((option) => option.value === value);
  const enabled = options
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index !== -1);
  const unavailable = disabled || !enabled.length;

  const show = (
    index = selected >= 0 && !options[selected].disabled
      ? selected
      : enabled[0],
  ) => {
    if (unavailable) return;
    search.current = { text: "", time: 0 };
    setActive(index);
    setOpen(true);
  };
  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange(option.value);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect) return;
      const viewport = window.visualViewport;
      const viewTop = viewport?.offsetTop ?? 0;
      const viewHeight = viewport?.height ?? window.innerHeight;
      const viewWidth = viewport?.width ?? window.innerWidth;
      if (rect.bottom < viewTop || rect.top > viewTop + viewHeight) {
        setOpen(false);
        return;
      }
      const below = viewTop + viewHeight - rect.bottom - 16;
      const above = rect.top - viewTop - 16;
      const naturalHeight = Math.min(320, panel.current?.scrollHeight || 320);
      const flip = below < naturalHeight && above > below;
      const maxHeight = Math.max(44, Math.min(320, flip ? above : below));
      const width = Math.min(rect.width, viewWidth - 24);
      setPosition({
        top: flip ? rect.top - 6 : rect.bottom + 6,
        transform: flip ? "translateY(-100%)" : "",
        left: Math.max(12, Math.min(rect.left, viewWidth - width - 12)),
        width,
        maxHeight,
      });
    };
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && panel.current?.contains(event.target))
        return;
      place();
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    window.visualViewport?.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
      window.visualViewport?.removeEventListener("resize", place);
    };
  }, [open, options.length]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !trigger.current?.contains(event.target) &&
        !panel.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (unavailable) setOpen(false);
  }, [unavailable]);

  useEffect(() => {
    if (!open) return;
    const option = panel.current?.children[active] as HTMLElement | undefined;
    if (!option || !panel.current) return;
    const container = panel.current;
    if (option.offsetTop < container.scrollTop)
      container.scrollTop = option.offsetTop;
    else if (
      option.offsetTop + option.offsetHeight >
      container.scrollTop + container.clientHeight
    )
      container.scrollTop =
        option.offsetTop + option.offsetHeight - container.clientHeight;
  }, [active, open]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const key = event.key;
    if (key === "Tab") {
      setOpen(false);
      return;
    }
    if (key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(key)) {
      event.preventDefault();
      if (key === "Enter" || key === " ") {
        if (open) choose(active);
        else show();
        return;
      }
      if (key === "Home" || key === "End") {
        show(key === "Home" ? enabled[0] : enabled[enabled.length - 1]);
        return;
      }
      if (!open) {
        show();
        return;
      }
      const next = Math.max(
        0,
        Math.min(
          enabled.length - 1,
          enabled.indexOf(active) + (key === "ArrowDown" ? 1 : -1),
        ),
      );
      setActive(enabled[next]);
      return;
    }
    if (key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey)
      return;
    event.preventDefault();
    const now = Date.now();
    const text =
      (now - search.current.time < 700 ? search.current.text : "") +
      key.toLocaleLowerCase();
    search.current = { text, time: now };
    const repeated = [...text].every((character) => character === text[0]);
    const term = repeated ? text[0] : text;
    const start = open ? active : selected;
    const ordered = [
      ...enabled.filter((index) => index > start),
      ...enabled.filter((index) => index <= start),
    ];
    const match = ordered.find((index) =>
      options[index].label.toLocaleLowerCase().startsWith(term),
    );
    if (match !== undefined) {
      setActive(match);
      setOpen(true);
    }
  };

  return (
    <div className={className}>
      <label
        className="block text-sm font-semibold text-burgundy-900"
        htmlFor={id}
        id={`${id}-label`}
      >
        {label}
      </label>
      <button
        aria-activedescendant={
          open && active >= 0 ? `${id}-option-${active}` : undefined
        }
        aria-controls={open ? listId : undefined}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-labelledby={`${id}-label`}
        className={`mt-2 flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border bg-white px-3 py-2.5 text-left text-sm font-normal text-ink-900 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${open ? "border-burgundy-900" : "border-cream-300 hover:border-burgundy-900/50"}`}
        disabled={unavailable}
        id={id}
        onBlur={(event) => {
          if (!panel.current?.contains(event.relatedTarget as Node | null))
            setOpen(false);
        }}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        ref={trigger}
        role="combobox"
        type="button"
      >
        <span className="min-w-0 break-words">
          {options[selected]?.label ?? placeholder}
        </span>
        <Icon
          name="chevronDown"
          size={18}
          className={`shrink-0 text-burgundy-900 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open &&
        createPortal(
          <div
            aria-labelledby={`${id}-label`}
            className="fixed z-[120] overflow-y-auto overscroll-contain rounded-xl border border-cream-300 bg-cream-50 p-1.5 shadow-[0_12px_32px_rgba(74,7,17,0.16)]"
            data-lenis-prevent
            id={listId}
            ref={panel}
            role="listbox"
            style={position}
          >
            {options.map((option, index) => (
              <div
                aria-disabled={option.disabled || undefined}
                aria-selected={index === selected}
                className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm leading-5 ${option.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"} ${index === selected ? "bg-burgundy-900 text-cream-50" : "text-ink-900"} ${index === active ? "ring-2 ring-inset ring-gold-400" : ""} ${index !== selected && index === active ? "bg-cream-100" : ""}`}
                id={`${id}-option-${index}`}
                key={option.value}
                onClick={() => choose(index)}
                onMouseDown={(event) => event.preventDefault()}
                onPointerMove={(event) => {
                  if (event.pointerType !== "touch" && !option.disabled)
                    setActive(index);
                }}
                role="option"
              >
                <span>{option.label}</span>
                {index === selected && (
                  <Icon name="check" size={18} className="shrink-0" />
                )}
              </div>
            ))}
          </div>,
          // Keep options inside a modal's accessible subtree when used in a dialog.
          trigger.current?.closest('[role="dialog"], dialog') ?? document.body,
        )}
    </div>
  );
}
