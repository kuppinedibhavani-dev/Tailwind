function App(){
  return(
    <div className="mini-h-screen bg-gray-100">
      <nav className="bg-white shadow p-4 flex flex-col md:flex-row md:justify-between gap-3">
        <a href="#"className="text-gray-700 hover:text-blue-600">Home</a>
        <a href="#"className="text-gray-700 hover:text-blue-600">Features</a>
        <a href="#"className="text-gray-700 hover:text-blue-600">Contact</a>
      </nav>

      <section className="p-6 text-center">
        <h2 className="font-bold text-xl md:text-3xl lg:text-5xl bg-gradient-to-r from-blue-500 to-purpke-600 bg-clip-text-text-transparent">Tailwind Css Basics Exploration</h2>
        <div className="mt-6 flex justify-center">
          <div className="rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
            <img src="https://via.placeholder.com/300"alt="Hero"/>
          </div>
        </div>
        <button className="mt-6 px-6 py-2 rounded bg-gray-300 active:bg-gray-400 transition">
          Click Me 
        </button>
      </section>

      <section className="p-6">
        <h3 className="text-xl font-semibold mb-4">Features</h3>
        <div className="grid drid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map((item)=>(
            <div key={item}className="bg-white p-4 rounded shadow">
              <img src="https:/via.placeholder.com/200"
              alt="Feature"
              className="rounded mb-3"/>
              <h4 className="font-bold">Feature Title</h4>
              <p className="text-gray-600">Feature description goes here.</p>
              <button className="mt-3 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>
      <section className="p-6">
        <ul className="list-disc list-inside pl-5 space-y-2">
          <li className="hover:text-blue-600">List Item One</li>
          <li className="hover:text-blue-600">List Item Two</li>
          <li className="hover:text-blue-600">List Item Three</li>
        </ul>
      </section>
      <section className="p-6 overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {["A","B","C","D"].map((row,index)=>(
              <tr key={index}className="even:bg-gray-100 hover:bg-gray-200">
                <td className="border p-2">User{row}</td>
                <td className="border p-2">user{row}@mail.com</td>
                <td className="border p-2">Member</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="p-6 ax-w-md mx-auto">
        <h3 className="text-xl font-semibold mb-4">Contact Form</h3>
        <form className="space-y-4">
          <input type="text"
          placeholder="Name"
          className="w-full p-2 rounded border 
          focus:outline-none
          focus:ring-2 focus:ring-blue-400"/>
           <input type="email"
          placeholder="Email"
          className="w-full p-2 rounded border 
          focus:outline-none
          focus:ring-2 focus:ring-blue-400"/>
           <input type="password"
          placeholder="Password"
          className="w-full p-2 rounded border 
          focus:outline-none
          focus:ring-2 focus:ring-blue-400"/>
          <button type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Submit
          </button>
        </form>
      </section>
    </div>
  )
}
export default App;