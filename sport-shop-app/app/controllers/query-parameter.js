exports.parseId = (value) => {
  const id = Number(value);
  return /^\d+$/.test(value) && id > 0 && id <= 2147483647 ? id : null;
};
