import service from "./result.service.js";

export const updateScore = async (req, res) => {
  await service.update();
  const result =  await service.get()

  return res.status(200).json({
    ok: true,
    message: "Score successfully updated.",
    result: result,
  });
};
