export default function EventModal({ date, close, refresh }) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    try {
      await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date }),
      });
      refresh();
      close();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow w-64"
      >
        <h2 className="text-lg font-semibold mb-2">Add Event on {date}</h2>
        <input
          name="title"
          placeholder="Event Title"
          required
          className="border w-full p-1 mb-3"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={close}
            className="px-3 py-1 border rounded"
          >
            Cancel
          </button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            type="submit"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
