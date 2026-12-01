<script>
    let { form } = $props();
</script>

<form method="POST">
    <label>
    Username
        <input
        type="text"
        name="username"
        placeholder="Username"
    />
    </label>

    <label>
        Password
        <input
            type="password"
            name="password"
            placeholder="Password"
        />

    </label>
    <button type="submit">Login</button>
</form>
