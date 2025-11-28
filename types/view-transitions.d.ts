interface ViewTransition {
    ready: Promise<void>;
    finished: Promise<void>;
    skipTransition: () => void;
}

interface Document {
    startViewTransition(updateCallback: () => Promise<void> | void): ViewTransition;
}
