import { useState } from "react"

const Calculator = () => {
    const [a, setA] = useState(0)
    const [b, setB] = useState(0)
    const handleSomar = () => {
        alert(a + b)
    }  
    const handleSubtrair = () => {
        alert(a - b)
    }
    const handleMultiplicar = () => {
        alert(a * b)
    }
    const handleDividir = () => {
        if (b === 0) {
            alert("Não é possível dividir por zero!")
            return
        }
        alert(a / b)
    }

    return (
        <div>
            <input type="number" onChange={(e) => {
                setA(Number(e.target.value))
            }} />
            <input type="number" onChange={(e) => {
                setB(Number(e.target.value))
            }} />
            <button onClick={handleSomar}>Somar!</button>
            <button onClick={handleSubtrair}>Subtrair!</button>
            <button onClick={handleMultiplicar}>Multiplicar!</button>
            <button onClick={handleDividir}>Dividir!</button>
        </div>
    )
}

export default Calculator;