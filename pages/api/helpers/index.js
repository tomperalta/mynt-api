// Libraries
import { parseToHsl } from "polished"
import Color from "colorjs.io"

// Colors database
import database from "../../../data/colors.json"

export const hexToObject = (color) => {
	let r = 0,
		g = 0,
		b = 0

	// 3 digits
	if (color.length == 4) {
		r = "0x" + color[1] + color[1]
		g = "0x" + color[2] + color[2]
		b = "0x" + color[3] + color[3]

		// 6 digits
	} else if (color.length == 7) {
		r = "0x" + color[1] + color[2]
		g = "0x" + color[3] + color[4]
		b = "0x" + color[5] + color[6]
	}

	return {
		R: r,
		G: g,
		B: b,
	}
}

const rgbToObject = (color) => {
	// This stores the RGB values in an array like: [255, 255, 255]
	const values = color
		.slice(color.indexOf("(") + 1, color.indexOf(")"))
		.split(",")

	return { R: values[0], G: values[1], B: values[2] }
}

const hslToObject = (color) => {
	const values = color
		.slice(color.indexOf("(") + 1, color.indexOf(")"))
		.replaceAll("%", "")
		.split(",")

	let h = values[0]
	let s = values[1]
	let l = values[2]

	s /= 100
	l /= 100
	const k = (n) => (n + h / 30) % 12
	const a = s * Math.min(l, 1 - l)
	const f = (n) =>
		l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))

	return {
		R: 255 * f(0),
		G: 255 * f(8),
		B: 255 * f(4),
	}
}

const stringSearch = (string) => {
	return database.filter((color) => {
		console.log(color.BRAND.concat(" " + color.COLORNAME))
		return (
			color.BRAND.toLowerCase().includes(string.toLowerCase()) ||
			color.COLORNAME.toLowerCase().includes(string.toLowerCase()) ||
			color.BRAND.concat(" " + color.COLORNAME)
				.toLowerCase()
				.includes(string.toLowerCase())
		)
	})
}

const stringToHSL = (color) => {
	// Type of color submitted:
	// - HEX
	// - RGB
	// - HSL
	// - Color name

	// HEX match
	// if (/^#([0-9A-F]{3}){1,2}$/i.test(color)) {
	// 	return hexToObject(color)
	// }

	// // RGB match
	// if (
	// 	/^rgb\((0|255|25[0-4]|2[0-4]\d|1\d\d|0?\d?\d),(0|255|25[0-4]|2[0-4]\d|1\d\d|0?\d?\d),(0|255|25[0-4]|2[0-4]\d|1\d\d|0?\d?\d)\)$/.test(
	// 		color
	// 	)
	// ) {
	// 	return rgbToObject(color)
	// }

	// // HSL match
	// if (
	// 	/^hsl\((0|360|35\d|3[0-4]\d|[12]\d\d|0?\d?\d),(0|100|\d{1,2})%,(0|100|\d{1,2})%\)$/.test(
	// 		color
	// 	)
	// ) {
	// 	return hslToObject(color)
	// }

	try {
		return parseToHsl(color)
	} catch (error) {
		return false
	}
}

export const getMatchingScore = (colorA, colorB) => {
	let toReturn
	const resultDelta = colorA.deltaE(colorB) * 100

	console.log(`Delta: ${resultDelta}`)

	if (resultDelta <= 1) {
		toReturn = "A"
	} else if (resultDelta <= 2) {
		toReturn = "B"
	} else if (resultDelta <= 3.5) {
		toReturn = "C"
	} else {
		toReturn = "D"
	}

	return toReturn
}

export const getClosest = (color) => {
	const colorObject = stringToHSL(color)

	if (!colorObject) {
		return stringSearch(color)
	}

	const searchColor = new Color("hsl", Object.values(colorObject))

	const sortedDatabase = database.sort((a, b) => {
		const colorA = new Color("hsl", Object.values(stringToHSL(a.HEX)))
		const colorB = new Color("hsl", Object.values(stringToHSL(b.HEX)))

		const deltaA = colorA.deltaE(searchColor)
		const deltaB = colorB.deltaE(searchColor)

		return deltaA - deltaB
	})

	const result = sortedDatabase[0]

	const matchingScore = getMatchingScore(
		searchColor,
		new Color("hsl", Object.values(stringToHSL(result.HEX)))
	)

	result.MATCHING_SCORE = matchingScore

	return result
}

export const getColor = (color) =>
	database.find((_color) => _color.COLORCODE === color)
