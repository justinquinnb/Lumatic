"use client";

import {
  createToaster as createQueue,
  toast as sharedQueue,
  type ToastActionData,
  ToastAction as ToastActionPrimitive,
  type ToastCancel,
  ToastClose as ToastClosePrimitive,
  type ToastData,
  ToastDescription as ToastDescriptionPrimitive,
  type ToastDismissDetails,
  Toast as ToastPrimitive,
  type Toaster as ToastQueue,
  type ToastOptions as ToastQueueOptions,
  ToastRegion as ToastRegionPrimitive,
  ToastTitle as ToastTitlePrimitive,
  type ToastType,
} from "@ui-sdk/react/toast";
import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

/*
 * Toasts on UI SDK's toast queue, called the way UI SDK and Sonner call
 * them (`toast("Saved")`, `toast.success(…)`, `toast.promise(…)`) or the way
 * Base UI's toast manager does (`toast.add({ title })`, `toast.close(id)`).
 * A `Toaster` shows them: a region at the screen's bottom end where they
 * stack, spread on hover or focus, and swipe away. A style draws each
 * toast's surface through its hook; the stacking and the motion, CSS only,
 * hold in every style, and stop under reduced motion.
 */

/** shadcn/ui's shape: a class string and plain children, around UI SDK's part props. */
type WithClassName<T> = Omit<T, "className" | "children"> & {
  className?: string;
  children?: React.ReactNode;
};

/**
 * Everything a toast can say and do, in either API: UI SDK's (`duration`,
 * `action`, `onDismiss`, `priority` "polite" or "assertive") or Base UI's
 * (`timeout`, `actionProps`, `onClose`, `priority` "low" or "high").
 */
export interface ToastOptions<Data extends object = object> {
  /** A button that does something, like Undo: its label and `onAction`. */
  action?: ToastActionData<React.ReactNode>;
  /** The props of its action button, as Base UI takes them: `children` is the label, `onClick` what it does. */
  actionProps?: React.ComponentPropsWithoutRef<"button">;
  /** A button that dismisses it, like Cancel. */
  cancel?: ToastCancel<React.ReactNode>;
  /** Anything else, for your own rendering. */
  data?: Data;
  description?: React.ReactNode;
  /** Whether people can dismiss it: swiping, Escape and its close button. */
  dismissible?: boolean;
  /** How long it shows, in ms. `Infinity` keeps it until it's closed. */
  duration?: number;
  /** Reuses a toast: one with this id that's still showing is updated. */
  id?: string;
  /** Runs when it closes, for any reason. */
  onClose?: () => void;
  /** Runs when it closes, with why; `details.cancel()` keeps it. */
  onDismiss?: (details: ToastDismissDetails) => void;
  /** Runs once it has animated out and left the screen. */
  onRemove?: () => void;
  /**
   * How screen readers announce it: `polite` (or `low`) waits for a pause,
   * `assertive` (or `high`) interrupts. Errors interrupt unless told otherwise.
   */
  priority?: "polite" | "assertive" | "low" | "high";
  /** How long it shows, in ms, as Base UI names it. `0` keeps it until it's closed. */
  timeout?: number;
  title?: React.ReactNode;
  /** `success`, `error`, `warning`, `info` or `loading` pick its icon and `data-type`. */
  type?: string;
}

/** A toast as the parts and `useToastManager` see it, whoever queued it. */
export interface ToastObject<Data extends object = object>
  extends ToastOptions<Data> {
  id: string;
}

export type ToastManagerAddOptions<Data extends object = object> =
  ToastOptions<Data>;

export type ToastManagerUpdateOptions<Data extends object = object> = Omit<
  ToastOptions<Data>,
  "id"
>;

type PromiseMessage<Data extends object, Value> =
  | React.ReactNode
  | ToastManagerUpdateOptions<Data>
  | ((value: Value) => React.ReactNode | ToastManagerUpdateOptions<Data>);

export interface ToastManagerPromiseOptions<
  Value,
  Data extends object = object,
> {
  /** Once it rejects. Without it, the toast closes. */
  // biome-ignore lint/suspicious/noExplicitAny: a rejection is typed any, so a handler can name its error's type.
  error?: PromiseMessage<Data, any>;
  /** While it's pending. */
  loading: React.ReactNode | ToastManagerUpdateOptions<Data>;
  /** Once it resolves. Without it, the toast closes. */
  success?: PromiseMessage<Data, Value>;
}

type Message<Data extends object> = React.ReactNode | ToastOptions<Data>;

/**
 * A queue of toasts and the function that adds to it: `toast("Saved")`,
 * `toast.success(…)`, `toast.add({ title })`. Each returns the toast's id.
 */
export interface Toaster<Data extends object = object> {
  /** Adds a toast from its options, as Base UI's manager does. */
  add: <T extends Data = Data>(options: ToastManagerAddOptions<T>) => string;
  /** Closes one toast, or every toast without an id. */
  close: (id?: string) => void;
  /** Closes one toast, or every toast without an id. */
  dismiss: (id?: string) => void;
  error: (message: Message<Data>, options?: ToastOptions<Data>) => string;
  info: (message: Message<Data>, options?: ToastOptions<Data>) => string;
  /** A toast that stays until it's updated or closed. */
  loading: (message: Message<Data>, options?: ToastOptions<Data>) => string;
  /**
   * A loading toast for a promise, turned into a success or an error toast
   * when it settles. Returns the promise.
   */
  promise: <Value, T extends Data = Data>(
    promise: Promise<Value> | (() => Promise<Value>),
    messages: ToastManagerPromiseOptions<Value, T>,
    options?: ToastOptions<T>
  ) => Promise<Value>;
  /** UI SDK's queue underneath, for a `ToastRegion` of your own. */
  queue: ToastQueue<React.ReactNode>;
  /** Calls `listener` whenever a toast is added, updated or closed. */
  subscribe: (listener: () => void) => () => void;
  success: (message: Message<Data>, options?: ToastOptions<Data>) => string;
  /** The toasts showing or waiting, newest first. */
  toasts: () => readonly ToastData<React.ReactNode>[];
  /**
   * Changes a toast that's still showing: new options, new content, or a
   * function of the toast as it is. Returns false once it has closed.
   */
  update: <T extends Data = Data>(
    id: string,
    options:
      | Message<T>
      | ((previous: ToastObject<T>) => ToastManagerUpdateOptions<T>)
  ) => boolean;
  warning: (message: Message<Data>, options?: ToastOptions<Data>) => string;
  (message: Message<Data>, options?: ToastOptions<Data>): string;
}

/** Base UI's name for a toaster. */
export type ToastManager<Data extends object = object> = Toaster<Data>;

const QUEUE_TYPES = new Set<string>([
  "default",
  "success",
  "error",
  "info",
  "warning",
  "loading",
]);

/** The toasts this file queued, told apart from toasts queued with UI SDK's own `toast()`. */
const managed = new WeakSet<object>();

/** Each queue's default duration, set by a mounted `Toaster`'s `timeout`. */
const queueDefaults = new WeakMap<object, { timeout?: number }>();

/** Each toaster's queue. */
const queues = new WeakMap<object, ToastQueue<React.ReactNode>>();

/** The queue behind a toaster: its own, or a UI SDK queue given as it is. */
const queueOf = (
  toaster: Toaster | ToastQueue<React.ReactNode>
): ToastQueue<React.ReactNode> =>
  queues.get(toaster) ?? (toaster as ToastQueue<React.ReactNode>);

/** A plain object of options, rather than content like a string or an element. */
const isOptions = (value: unknown): value is ToastOptions =>
  !!value &&
  typeof value === "object" &&
  Object.getPrototypeOf(value) === Object.prototype &&
  !("$$typeof" in value);

const optionsOf = <Data extends object>(
  message: Message<Data> | undefined,
  options?: ToastOptions<Data>
): ToastOptions<Data> => ({
  ...(isOptions(message) ? message : { title: message }),
  ...options,
});

/** A toast as the parts see it, whoever queued it. */
const toastObjectOf = (item: ToastData<React.ReactNode>): ToastObject => {
  const { data } = item;
  if (data && typeof data === "object" && managed.has(data)) {
    return data as ToastObject;
  }
  return {
    action: item.action,
    cancel: item.cancel,
    data: data as object | undefined,
    description: item.description,
    dismissible: item.dismissible,
    duration: item.duration,
    id: item.id,
    priority: item.priority,
    title: item.title,
    type: item.type,
  };
};

/** How long a toast shows, for the queue: `undefined` leaves it to the queue. */
const durationOf = (next: ToastObject, defaults: { timeout?: number }) => {
  if (next.duration !== undefined) {
    return next.duration;
  }
  const timeout =
    next.timeout ?? (next.type === "loading" ? undefined : defaults.timeout);
  if (timeout === undefined) {
    return;
  }
  return timeout > 0 ? timeout : Number.POSITIVE_INFINITY;
};

const priorityOf = (priority: ToastOptions["priority"]) => {
  if (priority === "high") {
    return "assertive";
  }
  return priority === "low" ? "polite" : priority;
};

const createFrom = <Data extends object>(
  queue: ToastQueue<React.ReactNode>
): Toaster<Data> => {
  let defaults = queueDefaults.get(queue);
  if (!defaults) {
    defaults = {};
    queueDefaults.set(queue, defaults);
  }
  const settings = defaults;

  const current = (id: string) => {
    const item = queue.toasts().find((entry) => entry.id === id);
    return item ? toastObjectOf(item) : undefined;
  };

  /** A toast as UI SDK's queue takes it, holding the whole toast in `data`. */
  const toQueue = (next: ToastObject): ToastQueueOptions<React.ReactNode> => {
    managed.add(next);
    let action = next.action;
    if (!action && next.actionProps) {
      // Base UI's action leaves the toast open; its `onClick` closes it if it wants.
      action = { dismiss: false, label: next.actionProps.children };
    }
    return {
      action,
      cancel: next.cancel,
      data: next,
      description: next.description,
      dismissible: next.dismissible,
      duration: durationOf(next, settings),
      id: next.id,
      onDismiss: (details) => {
        next.onDismiss?.(details);
        if (!details.canceled) {
          next.onClose?.();
        }
      },
      priority: priorityOf(next.priority),
      title: next.title,
      type: (next.type && QUEUE_TYPES.has(next.type)
        ? next.type
        : "default") as ToastType,
    };
  };

  const update: Toaster<Data>["update"] = (id, options) => {
    const previous = current(id);
    if (!previous) {
      return false;
    }
    const changes =
      typeof options === "function"
        ? options(previous as never)
        : optionsOf(options);
    const next: ToastObject = { ...previous, ...changes, id };
    // A loading toast that becomes a result takes a duration of its own.
    if (
      changes.type !== undefined &&
      changes.type !== previous.type &&
      changes.duration === undefined &&
      changes.timeout === undefined
    ) {
      next.duration = undefined;
      next.timeout = undefined;
    }
    if (changes.priority === undefined && changes.type !== previous.type) {
      next.priority = undefined;
    }
    return queue.update(id, toQueue(next));
  };

  const add: Toaster<Data>["add"] = (options) => {
    if (options.id && current(options.id)) {
      update(options.id, options);
      return options.id;
    }
    // The queue names it, so its ids never meet those of toasts queued
    // with UI SDK's own `toast()`.
    const record: ToastObject = { ...options, id: options.id ?? "" };
    const queued = toQueue(record);
    record.id = queue({ ...queued, id: options.id });
    return record.id;
  };

  const typed =
    (type: string) => (message: Message<Data>, options?: ToastOptions<Data>) =>
      add({ ...optionsOf(message, options), type });

  const dismiss = (id?: string) => queue.dismiss(id);

  const promise: Toaster<Data>["promise"] = (pending, messages, options) => {
    const id = add({
      ...optionsOf(messages.loading, options),
      type: "loading",
    } as ToastOptions<Data>);
    const settle = (
      type: "success" | "error",
      value: unknown,
      message: PromiseMessage<object, never> | undefined
    ) => {
      if (message === undefined) {
        dismiss(id);
        return;
      }
      const result =
        typeof message === "function" ? message(value as never) : message;
      update(id, { ...optionsOf(result), type } as ToastOptions<Data>);
    };
    let running: Promise<never>;
    try {
      running = (
        typeof pending === "function" ? pending() : pending
      ) as Promise<never>;
    } catch (error) {
      running = Promise.reject(error);
    }
    running.then(
      (value) => settle("success", value, messages.success as never),
      (error) => settle("error", error, messages.error as never)
    );
    return running;
  };

  const toaster = Object.assign(
    (message: Message<Data>, options?: ToastOptions<Data>) =>
      add(optionsOf(message, options)),
    {
      add,
      close: dismiss,
      dismiss,
      error: typed("error"),
      info: typed("info"),
      loading: typed("loading"),
      promise,
      queue,
      subscribe: queue.subscribe,
      success: typed("success"),
      toasts: queue.toasts,
      update,
      warning: typed("warning"),
    }
  ) as Toaster<Data>;
  queues.set(toaster, queue);
  return toaster;
};

/**
 * A toaster with a queue of its own, for a `Toaster` of its own:
 * `const toaster = createToaster()`, then `<Toaster toaster={toaster} />`.
 */
export const createToaster = <Data extends object = object>(
  options?: Parameters<typeof createQueue>[0]
): Toaster<Data> => createFrom<Data>(createQueue<React.ReactNode>(options));

/** `createToaster` under Base UI's name. */
export const createToastManager = createToaster;

/**
 * The shared toaster, on UI SDK's shared queue: toasts from
 * `@ui-sdk/react/toast` show in the `Toaster` too.
 */
export const toast: Toaster = createFrom(
  sharedQueue as ToastQueue<React.ReactNode>
);

interface ToastContextValue {
  limit?: number;
  manager: Toaster;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

/** The toast a part renders, with the toaster that holds it. */
const ToastItemContext = React.createContext<{
  manager: Toaster;
  toast: ToastObject;
} | null>(null);

/** A toaster for a queue: the toaster itself, or one made for a UI SDK queue. */
const toasterFor = (value: Toaster | ToastQueue<React.ReactNode>) =>
  queues.has(value)
    ? (value as Toaster)
    : createFrom(value as ToastQueue<React.ReactNode>);

/** The toasts of the nearest `Toaster`'s toaster (the shared one outside of it), and its methods. */
export const useToastManager = <Data extends object = object>() => {
  const manager = (React.useContext(ToastContext)?.manager ??
    toast) as Toaster<Data>;
  const list = React.useSyncExternalStore(
    manager.subscribe,
    manager.toasts,
    manager.toasts
  );
  const toasts = React.useMemo(
    () => list.map((item) => toastObjectOf(item) as ToastObject<Data>),
    [list]
  );

  return {
    add: manager.add,
    close: manager.close,
    promise: manager.promise,
    toasts,
    update: manager.update,
  };
};

export const useToast = useToastManager;

interface ToastProviderProps {
  children?: React.ReactNode;
  /**
   * How many toasts show at once; the rest wait their turn.
   *
   * @default 3
   */
  limit?: number;
  /**
   * How long toasts show, in ms, unless one says otherwise. `0` keeps them until closed.
   *
   * @default 5000
   */
  timeout?: number;
  /** The toaster it shows: the shared `toast` when unset. */
  toastManager?: Toaster | ToastQueue<React.ReactNode>;
}

/** Shares a toaster, its `limit` and its `timeout` with the parts inside. */
export const ToastProvider = (props: ToastProviderProps) => {
  const { children, limit, timeout, toastManager = toast } = props;
  const manager = React.useMemo(() => toasterFor(toastManager), [toastManager]);
  const value = React.useMemo(() => ({ limit, manager }), [limit, manager]);

  React.useLayoutEffect(() => {
    const defaults = queueDefaults.get(manager.queue);
    if (!defaults || timeout === undefined) {
      return;
    }
    defaults.timeout = timeout;
    return () => {
      defaults.timeout = undefined;
    };
  }, [timeout, manager]);

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
};

/** Kept for the other bases' markup: the region renders in the top layer. */
export const ToastPortal = (props: { children?: React.ReactNode }) => (
  <>{props.children}</>
);

/**
 * The mounted regions of each queue, oldest first. Only the oldest renders
 * the queue, so a page with several Toasters (each example with its own)
 * shows each toast once; when it unmounts, the next one takes over.
 */
const claims = new Map<object, object[]>();
const claimListeners = new Set<() => void>();

const watchClaims = (listener: () => void) => {
  claimListeners.add(listener);
  return () => {
    claimListeners.delete(listener);
  };
};

const notifyClaims = () => {
  for (const listener of claimListeners) {
    listener();
  }
};

/** Whether this region is the oldest mounted for its queue, so it renders. */
const useShowing = (queue: object) => {
  const [self] = React.useState(() => ({}));
  const showing = React.useSyncExternalStore(
    watchClaims,
    () => {
      const mounted = claims.get(queue) ?? [];
      return (mounted.length === 0 ? self : mounted[0]) === self;
    },
    // Every region renders on the server and while hydrating; the extra
    // ones step back once mounted, before the browser paints.
    () => true
  );

  React.useLayoutEffect(() => {
    claims.set(queue, [...(claims.get(queue) ?? []), self]);
    notifyClaims();
    return () => {
      const rest = (claims.get(queue) ?? []).filter((claim) => claim !== self);
      if (rest.length > 0) {
        claims.set(queue, rest);
      } else {
        claims.delete(queue);
      }
      notifyClaims();
    };
  }, [queue, self]);

  return showing;
};

type ToastRegionProps = Omit<
  React.ComponentProps<typeof ToastRegionPrimitive>,
  "className" | "toaster"
> & {
  className?: string;
  /** The toaster it shows: the shared `toast` when unset. */
  toaster?: Toaster | ToastQueue<React.ReactNode>;
};

/**
 * The region toasts stack in, at the screen's bottom end (centered on small
 * screens), in the top layer. Its children render each toast.
 */
export const ToastRegion = (props: ToastRegionProps) => {
  const { className, toaster = toast, ...rest } = props;

  return (
    <ToastRegionPrimitive
      className={cn(
        "pointer-events-none fixed inset-x-4 top-auto bottom-4 z-50 m-0 mx-auto w-auto max-w-sm overflow-visible border-0 bg-transparent p-0 outline-none sm:start-auto sm:end-4 sm:mx-0 sm:w-full",
        className
      )}
      toaster={queueOf(toaster)}
      {...rest}
    />
  );
};

type ToastViewportProps = Omit<
  ToastRegionProps,
  "children" | "className" | "toaster"
> & {
  /** Renders each toast; `ToastItem` when unset. */
  children?: (toast: ToastObject) => React.ReactNode;
  className?: string;
};

/**
 * The nearest `Toaster`'s region. With several for one toaster, only the
 * first mounted renders it, so each toast shows once.
 */
export const ToastViewport = (props: ToastViewportProps) => {
  const { children, maxVisible, ...rest } = props;
  const context = React.useContext(ToastContext);
  const manager = context?.manager ?? toast;
  const showing = useShowing(manager.queue);

  if (!showing) {
    return null;
  }

  return (
    <ToastRegion
      maxVisible={maxVisible ?? context?.limit}
      toaster={manager}
      {...rest}
    >
      {(item) => {
        const toastData = toastObjectOf(item);
        return (
          <ToastItemContext.Provider value={{ manager, toast: toastData }}>
            {children ? children(toastData) : <ToastItem toast={toastData} />}
          </ToastItemContext.Provider>
        );
      }}
    </ToastRegion>
  );
};

/** The toasts each queue's regions have shown. */
const shownToasts = new WeakMap<object, Set<string>>();

const forgetShown = (queue: object, id: string) => {
  shownToasts.get(queue)?.delete(id);
};

/**
 * Keeps a toast's entrance to its first showing: a region taking over its
 * queue shows the toasts already up where they are.
 */
const useEntrance = (queue: object | undefined, id: string | undefined) => {
  const [resumed] = React.useState(
    () => !!(queue && id && shownToasts.get(queue)?.has(id))
  );
  const el = React.useRef<HTMLElement | null>(null);

  React.useLayoutEffect(() => {
    if (!(queue && id)) {
      return;
    }
    let ids = shownToasts.get(queue);
    if (!ids) {
      ids = new Set();
      shownToasts.set(queue, ids);
    }
    ids.add(id);
    // UI SDK marks a toast's first frame `data-starting-style` as it binds,
    // and measures it, so the transition back from it is finished at once.
    const node = el.current;
    if (resumed && node?.hasAttribute("data-starting-style")) {
      node.removeAttribute("data-starting-style");
      for (const animation of node.getAnimations()) {
        if ("transitionProperty" in animation) {
          animation.finish();
        }
      }
    }
  }, [queue, id, resumed]);

  return el;
};

type ToastProps = WithClassName<React.ComponentProps<typeof ToastPrimitive>> & {
  /** Accepted for the other bases' markup: the region gives each toast its data. */
  toast?: ToastObject;
};

/**
 * One toast: the front one shows, the ones behind it peek out and spread
 * when the stack is hovered or focused. Swipe it, or press Escape on it,
 * to dismiss it.
 */
export const Toast = (props: ToastProps) => {
  const { className, toast: _toast, ref, ...rest } = props;
  const item = React.useContext(ToastItemContext);
  const latest = React.useRef(item);
  latest.current = item;
  const entrance = useEntrance(item?.manager.queue, item?.toast.id);
  const setRef = (el: HTMLLIElement | null) => {
    entrance.current = el;
    if (typeof ref === "function") {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  // Unmounted once it has animated out; a remount in development keeps it.
  React.useEffect(
    () => () => {
      const last = latest.current;
      if (
        last &&
        !last.manager.toasts().some((entry) => entry.id === last.toast.id)
      ) {
        forgetShown(last.manager.queue, last.toast.id);
        last.toast.onRemove?.();
      }
    },
    []
  );

  return (
    <ToastPrimitive
      className={cn(
        "rounded-2xl border bg-popover text-popover-foreground shadow-lg outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 group/toast pointer-events-auto absolute end-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom select-none will-change-transform",
        "[--gap:0.75rem] [--height:var(--toast-front-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset,0px)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-y,0px))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-x,0px))_translateY(calc(var(--toast-swipe-y,0px)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
        "after:absolute after:start-0 after:top-full after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-x,0px))_translateY(var(--offset-y))]",
        "data-starting-style:[transform:translateY(150%)] data-swiping:[transition:none]",
        // Leaving toasts fade too: UI SDK sets the swipe direction after the exit
        // starts, which restarts the transform's transition, and waits for the fade.
        "data-front:data-ending-style:h-(--toast-height) data-ending-style:opacity-0 [&[data-ending-style]:not([data-swipe-direction])]:[transform:translateY(150%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-y,0px)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-x,0px)-150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-x,0px)+150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-y,0px)-150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-y,0px)+150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-x,0px)-150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-x,0px)+150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-y,0px)-150%))]",
        "motion-reduce:transition-none!",
        className
      )}
      ref={setRef}
      {...rest}
    />
  );
};

export const ToastContent = (props: React.ComponentProps<"div">) => {
  const { className, ...rest } = props;

  // The toasts behind the front one fade their content while the stack is collapsed.
  return (
    <div
      className={cn(
        "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-not-data-front/toast:opacity-0 group-data-expanded/toast:opacity-100 motion-reduce:transition-none",
        className
      )}
      data-slot="toast-content"
      {...rest}
    />
  );
};

export const ToastTitle = (
  props: WithClassName<React.ComponentProps<typeof ToastTitlePrimitive>>
) => {
  const { className, ...rest } = props;

  return (
    <ToastTitlePrimitive
      className={cn("font-medium text-sm", className)}
      {...rest}
    />
  );
};

export const ToastDescription = (
  props: WithClassName<React.ComponentProps<typeof ToastDescriptionPrimitive>>
) => {
  const { className, ...rest } = props;

  return (
    <ToastDescriptionPrimitive
      className={cn("text-muted-foreground text-sm", className)}
      {...rest}
    />
  );
};

/** The toast's action, like Undo: its `action`, or Base UI's `actionProps`. */
export const ToastAction = (
  props: WithClassName<React.ComponentProps<typeof ToastActionPrimitive>>
) => {
  const { className, children, ...rest } = props;
  const actionProps = React.useContext(ToastItemContext)?.toast.actionProps;
  const {
    children: label,
    className: actionClassName,
    ...actionRest
  } = actionProps ?? {};

  return (
    <ToastActionPrimitive
      className={cn(
        buttonVariants({ size: "sm", variant: "outline" }),
        "shrink-0",
        actionClassName,
        className
      )}
      {...actionRest}
      {...rest}
    >
      {children ?? label}
    </ToastActionPrimitive>
  );
};

/** Closes the toast: an icon button unless it has children. */
export const ToastClose = (
  props: WithClassName<React.ComponentProps<typeof ToastClosePrimitive>>
) => {
  const { className, children, ...rest } = props;

  return (
    <ToastClosePrimitive
      aria-label={children ? undefined : "Close toast"}
      className={cn(
        children
          ? cn(buttonVariants({ size: "sm", variant: "ghost" }), "shrink-0")
          : cn(
              buttonVariants({ size: "icon-sm", variant: "ghost" }),
              "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground"
            ),
        className
      )}
      {...rest}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastClosePrimitive>
  );
};

export const ToastActionTrigger = ToastAction;
export const ToastCloseTrigger = ToastClose;

export const ToastIcon = (props: {
  /** The toast's type, which picks the icon: `success`, `error`, `warning`, `info` or `loading`. */
  type: string | undefined;
}) => {
  const { type } = props;
  let icon: React.ReactNode = null;

  if (type === "success") {
    icon = <CircleCheckIcon aria-hidden="true" />;
  }

  if (type === "info") {
    icon = <InfoIcon aria-hidden="true" />;
  }

  if (type === "warning") {
    icon = <TriangleAlertIcon aria-hidden="true" />;
  }

  if (type === "error") {
    icon = <OctagonXIcon aria-hidden="true" className="text-destructive" />;
  }

  if (type === "loading") {
    icon = <Spinner aria-hidden="true" />;
  }

  if (!icon) {
    return null;
  }

  return (
    <span
      className="shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none"
      data-slot="toast-icon"
    >
      {icon}
    </span>
  );
};

/** A toast drawn from its options: icon, title, description, action, cancel and close. */
export const ToastItem = (props: {
  /** The toast it renders. */
  toast: ToastObject;
}) => {
  const { toast: toastData } = props;
  const { cancel } = toastData;

  return (
    <Toast toast={toastData}>
      <ToastContent>
        <ToastIcon type={toastData.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        {cancel ? (
          <ToastClose action={cancel.onCancel}>{cancel.label}</ToastClose>
        ) : null}
        <ToastAction />
        {cancel ? null : <ToastClose />}
      </ToastContent>
    </Toast>
  );
};

type ToasterProps = ToastProviderProps &
  Omit<ToastViewportProps, "children"> & {
    /** The toaster it shows, the same as `toastManager`: the shared `toast` when unset. */
    toaster?: Toaster | ToastQueue<React.ReactNode>;
  };

/**
 * Shows a toaster's toasts: the shared `toast` unless you pass your own
 * `toaster`. Its children render before the region, so a demo can sit
 * inside it.
 */
export const Toaster = (props: ToasterProps) => {
  const { children, limit, timeout, toastManager, toaster, ...rest } = props;

  return (
    <ToastProvider
      limit={limit}
      timeout={timeout}
      toastManager={toastManager ?? toaster ?? toast}
    >
      {children}
      <ToastViewport {...rest} />
    </ToastProvider>
  );
};
