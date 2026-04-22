export const fetchProducts = () => {
  return async (dispatch: any) => {
    dispatch({type: "FETCH_PRODUCTS_REQUEST"});
    try {
      const response = await fetch("./data.json");
      const data = await response.json();
      // задержка специально
      setTimeout(() => {
        dispatch({type: "FETCH_PRODUCTS_SUCCESS", payload: data});
      }, 2000);
    }
    catch (error) {
      dispatch({type: "FETCH_PRODUCTS_FAILURE"});
    }
  };
};