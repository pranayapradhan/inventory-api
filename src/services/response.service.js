class ResponseService {
  #data;
  #messgae;
  #status;
  #options=null;

  setData(data) {
    this.#data = data;
    return this
  }

  setMessage(message) {
    this.#messgae = message;
    return this
  }

  setStatus(status) {
    this.#status = status;
    return this
  }

  setOptions(options) {
    this.#options = options;
    return this
  }

  send = (res) =>{
    res.json({
      data: this.#data,
      message: this.#messgae,
      status: this.#status,
      options: this.#options
    })
  }
}