const INITIAL_STATE = Object.freeze({
  status: "loading",
  rows: [],
  error: "",
});

export function normalizeSearchQuery(query) {
  return query.trim().replace(/\s+/g, " ");
}

export function deriveAvailability(stock) {
  if (stock === 0) {
    return { label: "Sold out", tone: "sold-out" };
  }

  if (stock <= 2) {
    return {
      label: `Only ${stock} left`,
      tone: "low",
    };
  }

  return { label: "In stock", tone: "available" };
}

export function enrichProduct(product) {
  return {
    ...product,
    availability: deriveAvailability(product.stock),
  };
}

export function catalogReducer(state, action) {
  switch (action.type) {
    case "loading":
      return { status: "loading", rows: [], error: "" };
    case "success":
      return {
        status: action.rows.length === 0 ? "empty" : "ready",
        rows: action.rows,
        error: "",
      };
    case "failure":
      return { status: "error", rows: [], error: action.error };
    default:
      return state;
  }
}

export function useCatalogViewModel(model, options = {}) {
  const { initialQuery = "", limit = null } = options;
  const [state, dispatch] = React.useReducer(catalogReducer, INITIAL_STATE);
  const [query, setQuery] = React.useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = React.useState(initialQuery);

  const load = React.useCallback(async () => {
    dispatch({ type: "loading" });

    try {
      const rows = await model.listProducts({ query: submittedQuery, limit });
      dispatch({ type: "success", rows: rows.map(enrichProduct) });
    } catch (error) {
      dispatch({
        type: "failure",
        error: error instanceof Error ? error.message : "Could not load products.",
      });
    }
  }, [limit, model, submittedQuery]);

  React.useEffect(() => {
    load();
  }, [load]);

  const submitSearch = React.useCallback(
    (event) => {
      event.preventDefault();
      const nextQuery = normalizeSearchQuery(query);

      if (nextQuery === submittedQuery) {
        load();
        return;
      }

      setSubmittedQuery(nextQuery);
    },
    [load, query, submittedQuery],
  );

  const clearSearch = React.useCallback(() => {
    setQuery("");

    if (submittedQuery === "") {
      load();
      return;
    }

    setSubmittedQuery("");
  }, [load, submittedQuery]);

  return {
    ...state,
    query,
    searchedFor: submittedQuery,
    setQuery,
    submitSearch,
    clearSearch,
    retry: load,
  };
}

export function useProductDetailViewModel(model, id) {
  const [state, dispatch] = React.useReducer(catalogReducer, INITIAL_STATE);

  const load = React.useCallback(async () => {
    dispatch({ type: "loading" });

    try {
      const product = await model.getProductById(id);
      dispatch({
        type: "success",
        rows: product ? [enrichProduct(product)] : [],
      });
    } catch (error) {
      dispatch({
        type: "failure",
        error: error instanceof Error ? error.message : "Could not load this product.",
      });
    }
  }, [id, model]);

  React.useEffect(() => {
    load();
  }, [load]);

  return {
    status: state.status,
    product: state.rows[0] ?? null,
    error: state.error,
    retry: load,
  };
}

export function useHashRoute() {
  const readRoute = () => globalThis.location?.hash.slice(1) || "/";
  const [route, setRoute] = React.useState(readRoute);

  React.useEffect(() => {
    const updateRoute = () => setRoute(readRoute());
    globalThis.addEventListener("hashchange", updateRoute);
    return () => globalThis.removeEventListener("hashchange", updateRoute);
  }, []);

  return route;
}
