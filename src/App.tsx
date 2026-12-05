import { useState } from 'react';
import { ThemeProvider, useTheme } from './Context';
import type { Theme } from './Context';
import { data } from './data';
import type { IItem } from './data';
import './styles.css';

export function App() {
    const [theme, setTheme] = useState<Theme>('light');

    function changeTheme() {
        setTheme((current) => (current === 'light' ? 'dark' : 'light'));
    }

    return (
        <ThemeProvider theme={theme}>
            <div className={`app app_${theme}`}>
                <button onClick={changeTheme}>Toggle theme</button>
                <List items={data} />
            </div>
        </ThemeProvider>
    );
}

function List({ items }: { items: IItem[] }) {
    return (
        <div>
            {items.map((item) => (
                <ListItem key={item.id} caption={item.name} />
            ))}
        </div>
    );
}

function ListItem({ caption }: { caption: string }) {
    const theme = useTheme();
    return <div className={`listItem listItem_${theme}`}>{caption}</div>;
}
