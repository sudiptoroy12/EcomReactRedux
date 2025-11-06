import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsAction } from "../store/itemsSlice";
import { fetchStatusAction } from "../store/fetchStatusSlice";


const ItemsFetch = () => {
  const fetchStatus = useSelector((data) => data.fetchStatus);
  const dispatch = useDispatch();

  console.log(fetchStatus);

  useEffect(() => {
    if(fetchStatus.fetchDone) return
    const controller = new AbortController();
    const signal = controller.signal;
   dispatch(fetchStatusAction.fetchingStarted())
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(fetchStatusAction.markFetchDone())
        dispatch(fetchStatusAction.fetchingFinished())
        dispatch(itemsAction.addInitialItems(items[0]));
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus]);

  return <div></div>;
};

export default ItemsFetch;


