import { useState, useEffect } from "react"

// Styles
import styles from "../styles/Home.module.css"

// Helpers
import { hexToObject } from "./api/helpers"

const Home = () => {
	const [loading, setLoading] = useState(false)
	const [color, setColor] = useState(null)
	const [match, setMatch] = useState(null)

	const handleSubmit = (event) => {
		event.preventDefault()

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
	}

	const handleColorChange = (event) => {
		const {
			target: { value },
		} = event

		setColor(value)
	}

	return (
		<div className={styles.container}>
			<h1>Please select a color</h1>

			<form onSubmit={handleSubmit}>
				<input type="text" onChange={handleColorChange} />
				{/* <input type="color" onChange={handleColorChange} /> */}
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
