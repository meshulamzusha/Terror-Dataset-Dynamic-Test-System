import { readFile, writeFile } from "node:fs/promises";

const get = async () => {
  try {
    const resultJson = await readFile("./data/result.json", "utf-8");
    const result = JSON.parse(resultJson);

    return result;
  } catch (error) {
    console.log(error);
  }
};

const update = async () => {
  try {
    const currentResult = await get();
    await writeFile(
      "./data/result.json",
      JSON.stringify({
        date: new Date().toLocaleString(),
        score: currentResult.score + 1,
      }),
    );
  } catch (error) {
    console.log(error);
  }
};

export default {
  get,
  update,
};
