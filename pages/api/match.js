// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
// Helpers
import { getClosest } from "./helpers"

export default function handler(req, res) {
	const { color } = req.query
	console.log(req.query)
	res.status(200).json({ color: getClosest(color) })
}
