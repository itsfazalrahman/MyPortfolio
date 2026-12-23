const onSubmit = async (e) => {
  e.preventDefault();
  const form = e.target;
  setStatus("sending");

  const formData = new FormData(form);
  const body = Object.fromEntries(formData);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "c79e5542-2ecf-4473-9af9-6191518f01f0",
        ...body,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setStatus("success");
      form.reset();
    } else {
      console.error(data);
      setStatus("error");
    }
  } catch (err) {
    console.error(err);
    setStatus("error");
  }
};
