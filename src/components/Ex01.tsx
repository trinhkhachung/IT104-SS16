import React from "react";

const Ex01: React.FC = () => {
    const subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

    return (
        <div>
            <h2>Danh sách môn học</h2>
            <ul>
                {subjects.map((subject, index) => (
                    <li key={index}>{subject}</li>
                ))}
            </ul>
        </div>
    );
};

export default Ex01;
