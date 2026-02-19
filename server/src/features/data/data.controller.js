import { loadCsv } from "./data.service.js";

export const get50rows = async (req, res) => {
    const first50rows = (await loadCsv()).slice(0, 50)

    return res.status(200).json({
        ok: true,
        data: first50rows,
    })
}