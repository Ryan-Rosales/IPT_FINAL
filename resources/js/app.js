require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import AppRouter from './Router';
import '../sass/Dashboard.scss';

const container = document.getElementById('react-app');
if (container) {
    ReactDOM.render(<AppRouter />, container);
}
