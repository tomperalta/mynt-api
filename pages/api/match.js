// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
// Helpers
import { getClosest } from "./helpers"

export default function handler(req, res) {
	if (req.method === "POST") {
		const { color } = req.body

		if (color) {
			res.setHeader("Access-Control-Allow-Origin", "*")
			res.status(200).json({ color: getClosest(color) })
		} else {
			res.status(400).json({ message: "Error: missing `color` parameter." })
		}
	} else if (req.method === "OPTIONS") {
		res.status(200).end()
	} else {
		res.status(405).send({ message: "Only POST requests allowed" })
	}
}
