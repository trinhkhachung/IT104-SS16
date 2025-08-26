import React, { Component } from "react";

type State = {
    isDarkMode: boolean;
};

class ThemeSwitcher extends Component<{}, State> {
    state: State = {
        isDarkMode: false,
    };

    toggleTheme = () => {
        this.setState((prevState) => ({
            isDarkMode: !prevState.isDarkMode,
        }));
    };

    render() {
        const { isDarkMode } = this.state;

        const themeStyle: React.CSSProperties = {
            backgroundColor: isDarkMode ? "#222" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            transition: "all 0.3s ease",
        };

        return (
            <div style={themeStyle}>
                <h1>
                    {isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}
                </h1>
                <button
                    onClick={this.toggleTheme}
                    style={{
                        padding: "10px 20px",
                        marginTop: "20px",
                        borderRadius: "8px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Chuyển theme
                </button>
            </div>
        );
    }
}

export default ThemeSwitcher;
