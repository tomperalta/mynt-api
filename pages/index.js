import { useState, useEffect } from "react"

// Styles
import styles from "../styles/Home.module.css"

const hexToRgb = (color) => {
	const r = 0,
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

const Home = () => {
	const [loading, setLoading] = useState(false)
	const [color, setColor] = useState(null)
	const [match, setMatch] = useState(null)

	useEffect(() => {
		setMatch(null)
		setLoading(true)
		fetch("/api/match", {
			method: "POST",
			headers: {
				"content-type": "application/json",
			},
			body: JSON.stringify({
				color: color,
			}),
		})
			.then((response) => response.json())
			.then((response) => {
				const { color } = response

				if (color) {
					setMatch(color)
					setLoading(false)
				}
			})
	}, [color])

	const handleColorChange = (event) => {
		const {
			target: { value },
		} = event

		setColor(hexToRgb(value))
	}

	return (
		<div className={styles.container}>
			<h1>Please select a color</h1>

			<form>
				<input type="color" onChange={handleColorChange} />
			</form>

			<div>
				<h1>Your match is</h1>

				{loading && <p>Loading...</p>}

				{match && (
					<div style={{ textAlign: "center" }}>
						<div
							className={styles.square}
							style={{
								backgroundColor: match.HEX,
							}}
						>
							<div>
								<p>Farbton: {match.Farbton}</p>
								<p>HEX: {match.HEX}</p>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}

export default Home
