import React, { ChangeEvent, FormEvent } from "react";

type FormData = {
    name: string;
    email: string;
    age: string;
};

type State = {
    formData: FormData;
    error: string;
    submitted: boolean;
};

class UserForm extends React.Component<{}, State> {
    state: State = {
        formData: {
            name: "",
            email: "",
            age: "",
        },
        error: "",
        submitted: false,
    };

    handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState((prevState) => ({
            formData: {
                ...prevState.formData,
                [name]: value,
            },
        }));
    };

    handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const { name, email, age } = this.state.formData;

        if (!email.includes("@")) {
            this.setState({ error: "Email không hợp lệ", submitted: false });
            return;
        }

        if (parseInt(age) < 0) {
            this.setState({ error: "Tuổi không được âm", submitted: false });
            return;
        }

        if (!name || !email || !age) {
            this.setState({ error: "Vui lòng nhập đầy đủ thông tin", submitted: false });
            return;
        }

        this.setState({ error: "", submitted: true });
    };

    handleReset = () => {
        this.setState({
            formData: { name: "", email: "", age: "" },
            error: "",
            submitted: false,
        });
    };

    render() {
        const { formData, error, submitted } = this.state;
        const { name, email, age } = formData;

        return (
            <div style={{ padding: "20px" }}>
                <h2>User Form</h2>
                <form onSubmit={this.handleSubmit}>
                    <div>
                        <label>Tên: </label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={this.handleChange}
                        />
                    </div>
                    <div>
                        <label>Email: </label>
                        <input
                            type="text"
                            name="email"
                            value={email}
                            onChange={this.handleChange}
                        />
                    </div>
                    <div>
                        <label>Tuổi: </label>
                        <input
                            type="number"
                            name="age"
                            value={age}
                            onChange={this.handleChange}
                        />
                    </div>
                    <button type="submit">Gửi</button>
                    <button type="button" onClick={this.handleReset}>
                        Xóa tất cả
                    </button>
                </form>

                {error && <p style={{ color: "red" }}>{error}</p>}

                {submitted && (
                    <div style={{ marginTop: "20px" }}>
                        <h3>Thông tin người dùng:</h3>
                        <p>Tên: {name}</p>
                        <p>Email: {email}</p>
                        <p>Tuổi: {age}</p>
                    </div>
                )}
            </div>
        );
    }
}

export default UserForm;
