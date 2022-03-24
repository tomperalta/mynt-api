import diff from "color-diff"

// Colors database
import database from "../../../data/colors.json"

export const getClosest = (color) => {
	return diff.closest(color, database)
}
