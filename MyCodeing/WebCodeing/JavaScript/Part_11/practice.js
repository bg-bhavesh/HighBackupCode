function grret() {
  return new Promise((resolve, reject) => {
    resolve("hello");
  });
}

const data = await grret();
console.log(data);
