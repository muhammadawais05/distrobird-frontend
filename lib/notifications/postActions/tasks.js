const afterCreateTask = () => {
  const postActions = {
    actions: [],
    greeting: `Welldone, you have added a new task`
  };
  return postActions;
};

export { afterCreateTask };
