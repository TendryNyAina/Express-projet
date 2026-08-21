function User(props) {
    const users = [
        { name: "Doe", firstName: "rambo" },
        { name: "Doe", firstName: "bond" }
    ];

    return (
        <>
            {users.map((user, index) => (
                <div key={index}>
                    <p>Name: {user.name}</p>
                    <p>First Name: {user.firstName}</p>
                </div>
            ))}
        </>
    );
}

export default User;