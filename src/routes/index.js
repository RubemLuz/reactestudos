import React from 'react';
import { Switch } from 'react-router-dom';
import {toast} from 'react-toastify';

import MyRoute from './myRoute';
import Login from '../pages/Login';
import Error404 from '../pages/Page404';

export default function Routes()
{
    toast.success('Sucesso amigo!');
    toast.error('Erro amigo!');

    return(
        <Switch>
            <MyRoute exact path="/" component={Login}/>
            <MyRoute exact path="*" component={Error404}/>
        </Switch>
    );
}