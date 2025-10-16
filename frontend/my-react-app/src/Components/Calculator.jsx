import { useState } from 'react';
import { evaluate } from 'mathjs'; /*função para avaliar/calcular determinado tipo de dado, por ex uma str*/
import '../Components/Calculator.css';

    /*useState('') = cria uma variavel com memoria pra esse componente,
    e o valor inicial dela é uma string vazia. */
function Calculator() {
    /*input é o valor atual da variavel, setInput é uma função que altera o valor do input*/
    const [input, setInput] = useState('');
    /*o [input, setInput] esta entre colchetes pq eh uma 'desestruturaçao de array'.
    eh necessario usar quando se usa o useState, pois eh ele que guarda o valor da variavel na memoria. input
    o valor inicial, setinput como o proximo, e eles vao sendo armazenados*/

    /*arrow function '=>' uma forma de escrever funçoes em js
    Cria uma constante chamada handleButtonClick que armazena uma função. Essa função 
    recebe um parâmetro chamado value e (=>) executa o bloco de código que está dentro das chaves
    tem esse nome de handleButtonClick pq handle já declara que trata-se de um EVENTO. Button 
    pq trata-se de um botao, mas poderia ser handleFormSubmit, ou handleInputChange. E click
    que descreve o evento específico. entao o nome handleButtonClick quer dizer:
    Função que Gerencia o evendo de Clique em um Botao*/
    const handleButtonClick = (value) => {
        /*    (value) é o numero clicado, ex (5), o input é o espaço da memoria que o valor 5 vai ocupar,
    Pense em input como o valor ATUAL que está lido daquele espaço de memória.
    E setInput é a ação de ESCREVER um novo valor nesse mesmo espaço.*/
        if (value === 'C') {
            setInput('');
        } else if (value === '=') {
            try {
                const result = evaluate(input);
                setInput(result.toString());
            } catch (error) {
                setInput('Erro');
            }
        } else {
            setInput(input + value);
        }   
    };

    const buttons = [
        '1','2','3','+',
        '4','5','6','-',
        '7','8','9','*',
        '0','C','=','/'
    ];


    return (
        <div className="calculadora">
            <div className="display">
                {input || '0'}
            </div>
            <div className="buttons">
                {buttons.map((btn) => (
                    <button key={btn} onClick={() => handleButtonClick(btn)}>
                        {btn}
                </button>
                ))}       
            </div>
        </div>
    );
}

export default Calculator;