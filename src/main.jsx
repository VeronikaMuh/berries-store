import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Store } from './Store';
import './index.css';

createRoot(document.getElementById('root')).render(
	<BrowserRouter>
		<Store />
	</BrowserRouter>,
);
