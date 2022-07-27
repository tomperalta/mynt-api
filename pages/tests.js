import React, { useEffect, useState } from "react"

// Data
import database from "../data/colors.json"

// Libraries
import Color from "colorjs.io"

const Tests = () => {
	const [search, setSearch] = useState(null)
	const [matches, setMatches] = useState(null)

	useEffect(() => {
		setMatches(null)
	}, [search])

	const colorSpaces = ["lab", "ictcp", "jzazbz"]

	const getDistance = (a, b, space) => {
		const colorA = new Color(a)
		const colorB = new Color(b)

		return colorA.distance(colorB, space)
	}

	const getClosests = (color) => {
		const toReturn = []

		const searchColor = new Color(color)

		colorSpaces.forEach((space) => {
			let _toReturn = {
				space: space,
			}

			const sortedDatabase = database.sort((a, b) => {
				const colorA = new Color(a.HEX)
				const colorB = new Color(b.HEX)

				const deltaA = searchColor.distance(colorA, space)
				const deltaB = searchColor.distance(colorB, space)

				return deltaA - deltaB
			})

			_toReturn.colors = sortedDatabase

			toReturn.push(_toReturn)
		})

		return toReturn
	}

	const handleSubmit = (event) => {
		event.preventDefault()

		if (search) {
			setMatches(getClosests(search))
		}
	}

	return (
		<>
			<div style={{ position: "sticky", top: "0" }}>
				<form onSubmit={handleSubmit}>
					<input
						type="text"
						name="search"
						onChange={(event) => setSearch(event.target.value)}
					/>
					<button type="submit">Search</button>
				</form>
			</div>

			<div>
				{matches &&
					matches.map((match) => (
						<div style={{ minHeight: "100vh" }} key={match.HEX}>
							<h1>{match.space}</h1>

							<div>
								<div
									style={{
										width: "100%",
										height: "60px",
										position: "sticky",
										top: "0",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										backgroundColor: search,
									}}
								>
									<p>
										<b>Search: {search}</b>
									</p>
								</div>
								<div style={{ display: "flex", flexWrap: "wrap" }}>
									{match.colors.map((color) => (
										<div
											key={color.HEX}
											style={{
												width: "10%",
												aspectRatio: "1",
												display: "flex",
												flexDirection: "column",
												alignItems: "center",
												justifyContent: "center",
												backgroundColor: color.HEX,
												fontSize: "10px",
											}}
										>
											<p>{color.HEX}</p>
											<p>
												<b>
													Distance:{" "}
													{getDistance(search, color.HEX, match.space)}
												</b>
											</p>
										</div>
									))}
								</div>
							</div>
						</div>
					))}
			</div>
		</>
	)
}

export default Tests
