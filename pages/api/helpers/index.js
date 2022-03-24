import diff from "color-diff"

export const getClosest = (color) => {
	const palette = [
		{
			R: 249,
			G: 248,
			B: 243,
		},
		{
			R: 250,
			G: 245,
			B: 239,
		},
		{
			R: 121,
			G: 117,
			B: 116,
		},
		{
			R: 201,
			G: 196,
			B: 193,
		},
		{
			R: 223,
			G: 221,
			B: 217,
		},
	]

	return diff.closest(color, palette)
}
