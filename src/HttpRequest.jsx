import React, { useEffect, useReducer } from 'react';

const initialState = {
  isLoading: false,
  data: [],
  error: '',
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return {
        isLoading: true,
        data: [],
        error: '',
      };

    case 'FETCH_SUCCESS':
      return {
        isLoading: false,
        data: action.payload,
        error: '',
      };

    case 'FETCH_ERROR':
      return {
        isLoading: false,
        data: [],
        error: action.payload,
      };

    default:
      return state;
  }
};

function HttpRequest() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'FETCH_START' });

    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }

        return res.json();
      })
      .then((json) =>
        dispatch({
          type: 'FETCH_SUCCESS',
          payload: json,
        })
      )
      .catch((err) =>
        dispatch({
          type: 'FETCH_ERROR',
          payload: err.message,
        })
      );
  }, []);

  return (
    <div>
      {state.isLoading && <p>Loading...</p>}

      {state.error && <p>{state.error}</p>}

      {state.data.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}

export default HttpRequest;
