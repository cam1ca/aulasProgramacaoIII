/*Servir como a representação visual de cada carta no jogo e permitir que o usuário interaja com ela.
O componente deve ser renderizado como um botão que:
Apresenta uma borda vermelha se a carta estiver selecionada.
Apresenta um fundo verde se a carta já foi encontrada.
Exibe o nome da carta caso tenha sido selecionada ou já tenha sido achada, caso contrário, mostra um asterisco (*). */

import { useState } from 'react';
import './Cartas.css';

const Carta = ({ carta, onCartaClick, isSelecionada, isEncontrada })/*props. infos que o componento
Memoria vai passar para cada Carta*/ => {
    const classes = [
        'carta',
        isSelecionada ? 'selecionada': '',
        isEncontrada ? 'encontrada':'',
    ].join(' ');

    return (
        <button className={classes} onClick={() => onCartaClick(carta)}>
            {isSelecionada || isEncontrada ? carta.id : '*'}
        </button>
    );
};

export default Carta;


