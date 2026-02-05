import { useState } from 'react'
import './index.css'

const App = () => {
	const [view, setView] = useState('employees')
	const [user, setUser] = useState({ login: 'Antol69', password: '123', name: 'Antol' })
	const [employees, setEmployess] = useState([])

	const handleAddEmployess = (name, rate) => {
		setEmployess([...employees, { name: name, rate: rate, id: Date.now() }])
	}

	return (
		<>
			{view === 'login' && <Login user={user} onSetView={setView} />}
			{view === 'dashboard' && <Dashboard user={user} onSetView={setView} />}
			{view === 'employees' && (
				<Employees onSetView={setView} handleAddEmployess={handleAddEmployess} onEmployess={employees} />
			)}
		</>
	)
}

const Login = ({ user, onSetView }) => {
	const [login, setLogin] = useState('')
	const [password, setPassword] = useState('')

	const handleSubmit = e => {
		e.preventDefault()

		login.trim()
		password.trim()

		setLogin('')
		setPassword('')

		if (user.login !== login) return console.log('Nie znaleziono użytkownika!')
		if (user.password !== password) return console.log('Nie udało się zalogować!')

		onSetView('dashboard')
	}

	return (
		<div className="login-container">
			<form onSubmit={e => handleSubmit(e)}>
				<input value={login} onChange={e => setLogin(e.target.value)} type="text" placeholder="Wpisz login:"></input>
				<input
					value={password}
					onChange={e => setPassword(e.target.value)}
					type="password"
					placeholder="Wpisz hasło:"></input>
				<button>Zaloguj</button>
			</form>
			<div className="blur"></div>
			<div className="circle circle-1"></div>
			<div className="circle circle-2"></div>
		</div>
	)
}

const Dashboard = ({ user, onSetView }) => {
	return (
		<div className="dashboard-container">
			<p className="dashboard-title">
				Witaj, <span className="primaryColor">{user.name}!</span>
			</p>
			<div className="sidebar">
				<div className="sidebar-top">
					<p>
						<i className="bi bi-person"></i> O mnie
					</p>
					<p>
						<i className="bi bi-calendar-range"></i> Kalendarz
					</p>
					<p onClick={() => onSetView('employees')}>
						<i className="bi bi-people"></i> Łachudry
					</p>
					<p></p>
				</div>
				<div className="sidebar-bottom">
					<p>
						<i className="bi bi-gear"></i> Ustawienia
					</p>
					<p onClick={() => onSetView('login')}>
						<i className="bi bi-box-arrow-left"></i> Wyloguj
					</p>
				</div>
			</div>
			<div className="blur-two"></div>
			<div className="circle-two circle-two-1"></div>
			<div className="circle-two circle-two-2"></div>
		</div>
	)
}

const Employees = ({ onSetView, handleAddEmployess, onEmployess }) => {
	const [visible, setVisible] = useState(false)

	const [name, setName] = useState('')
	const [rate, setRate] = useState('')

	const handleSubmit = e => {
		e.preventDefault()

		name.trim()
		rate.trim()

		handleAddEmployess(name, rate)

		handleClose()
	}

	const handleClose = () => {
		setName('')
		setRate('')
		setVisible(false)
	}

	return (
		<div className="employees-container">
			<div className="employees-top">
				<p className="employees-text">Łachudry (X)</p>
				<button onClick={() => onSetView('dashboard')} className="back">
					<i class="bi bi-arrow-left-short"></i>
				</button>
			</div>
			<div className="employees-header">
				<div className="employees-options">
					<input type="text" placeholder="Szukaj"></input>
					<button onClick={() => setVisible(true)} className="employees-add">
						<i class="bi bi-plus-circle"></i>
					</button>
				</div>
			</div>
			<div className="employees-list">
				{onEmployess.map(emp => (
					<EmployessCard employees={emp} />
				))}
			</div>
			{visible && (
				<form onSubmit={e => handleSubmit(e)} className="employees-form">
					<i onClick={handleClose} className="close bi bi-x"></i>
					<input
						value={name}
						onChange={e => setName(e.target.value)}
						required
						type="text"
						placeholder="Imię nazwisko:"></input>
					<input
						value={rate}
						onChange={e => setRate(e.target.value)}
						required
						type="number"
						placeholder="Wpisz stawkę:"></input>
					<button>Dodaj</button>
				</form>
			)}
			<div className="blur"></div>
			<div className="circle-3 circle-white"></div>
			<div className="circle-3 circle-purple"></div>
		</div>
	)
}

const EmployessCard = ({ employees }) => {
	return (
		<div className="employees-card">
			<div className="employees-left">
				<p>{employees.name}</p>
			</div>
			<div className="employees-right">
				<p>
					<span className="lightgray">Stawka godzinowa:</span>{' '}
					<span className="specialColor">{employees.rate} PLN</span>
				</p>
				<p className="mt">
					<span className="specialColor">ID:</span> <span>{employees.id}</span>
				</p>
			</div>
		</div>
	)
}

export default App
