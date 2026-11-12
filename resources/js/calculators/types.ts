// A calculator's graph is a declared shape: its node, control, chart and table types are generated from
// the Data classes under app/Data/Graph (App.Data.Graph.*, with App.Enums.NodeKind, NodeFormat and
// Reducer). Only the client's own state stays hand-written here.

// One row of a collection control's live value, keyed by field id. The control's `default` declares the
// same shape; this is the name the engine and the widget hold it under while the reader edits it.
export type CollectionRow = Record<string, number | string | boolean>;
