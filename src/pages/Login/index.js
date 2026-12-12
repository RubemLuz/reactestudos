import React from 'react';
import { useDispatch } from 'react-redux';

import { Container } from '../../styles/GlobalStyle';
import { Title, Paragrafo } from './styled';

import axios from '../../services/axios';

export default function Login()
{
    const dispatch = useDispatch();

    function handleClick(e) {
        e.preventDefault();

        dispatch({
            type: 'BOTAO_CLICADO',

        }); 
        dispatch({
            type: 'BOTAO_CLICADO_NOVAMENTE',
            
        }); 
        console.log('Botão Ativo!');
    }

    React.useEffect(() =>{
        console.log("Renderizado com sucesso!");
        async function getData() {
            const response = await axios.get('/alunos');
            console.log(response);
        }
        getData();

    }, []);

    return(
        <Container>
            <Title>
                Login
                <small>Salve Salve</small>
            </Title>
            <Paragrafo>Isso é um teste do React</Paragrafo>
            <button type='button' onClick={handleClick}>Enviar</button>
        </Container>
    );
}