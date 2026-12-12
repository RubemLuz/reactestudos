import { createStore } from 'redux';

const initialState = {
    botaoOn: false,
};

const reducer = (state = initialState, action) => 
    {
        switch(action.type)
        {
            case 'BOTAO_CLICADO':
                {
                    const newState = {...state};
                    newState.botaoOn = !newState.botaoOn;

                    console.log('Botão clicado ativado!' + newState.botaoOn);
                    return state;
                }

            case 'BOTAO_CLICADO_NOVAMENTE':
                {
                    return state;
                }


            default:
                {
                    return state;
                }
        }

    };

const store = createStore(reducer);

export default store;