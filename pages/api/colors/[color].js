// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
// Helpers
import { getColor } from "../helpers/"

export default function handler(req, res) {
	res.setHeader("Access-Control-Allow-Origin", "*")
	res.setHeader("Access-Control-Allow-Credentials", "true")
	res.setHeader("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS,POST,PUT")
	res.setHeader(
		"Access-Control-Allow-Headers",
		"Access-Control-Allow-Headers, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers"
	)

	if (req.method === "GET") {
		const { color } = req.query

		if (color) {
			console.log(getColor(color))
			res.status(200).json({ color: getColor(color) || false })
		} else {
			res.status(400).json({ message: "Error: missing `color` parameter." })
		}
	} else if (req.method === "OPTIONS") {
		res.status(200).end()
	} else {
		res.status(405).send({ message: "Only GET requests allowed" })
	}
}
