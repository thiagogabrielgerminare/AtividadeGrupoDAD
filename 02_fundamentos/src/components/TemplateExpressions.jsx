const TemplateExpressions = () => {
    const name = "Rodox"
    const data = { age: 30, job: "Programador" }
    return (
        <div>
            <h1>Olá {name}, tudo bem?</h1>
            <h2>Você tem {data.age} anos e trabalha como {data.job}</h2>
            <p>{4 + 4}</p>
        </div>
    )
}

export default TemplateExpressions;