// Create App Component
const App = () => {

    return React.createElement(

        "div",

        {
            className: "app"
        },

        React.createElement(
            "h1",
            {},
            "Pixel Perfect Pizzas"
        )

    );
};


// Select root element
const container = document.getElementById("root");


// Create React root
const root = ReactDOM.createRoot(container);


// Render App component
root.render(
    React.createElement(App)
);