/**
 * 1. Chuck Norris programs do not accept input
 *
 * `GET` a random joke inside the function, using the API: http://www.icndb.com/api/
 * (use `node-fetch`) and print it to the console.
 * Make use of `async/await` and `try/catch`
 *
 * Hints
 * - To install node dependencies you should first initialize npm
 * - Print the entire response to the console to see how it is structured.
 */

async function printChuckNorrisJoke() {
  try {
    const res = await fetch(
      "http://api.icndb.com/jokes/random?escape=javascript"
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    console.log(data?.value?.joke);
  } catch (err) {
    console.error("Failed to fetch joke:", err.message);
  }
}

printChuckNorrisJoke();
