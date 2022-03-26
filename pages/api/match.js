// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
// Helpers
import { getClosest } from "./helpers"

export default function handler(req, res) {
	if (req.method === "POST") {
		const { color } = req.body

		console.log(color)

		if (color) {
			res.status(200).json({ color: getClosest(color) })
		} else {
			res.status(400).json({ message: "Error: missing `color` parameter." })
		}
	} else {
		res.status(405).send({ message: "Only POST requests allowed" })
	}
}
