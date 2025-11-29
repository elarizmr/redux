import React from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Email və şifrəni doldur.");
      return;
    }

    try {
      setLoading(true);

     
      const res = await fetch(
        `${API_URL}/users?email=${encodeURIComponent(
          email
        )}&password=${encodeURIComponent(password)}`
      );

      const data = await res.json();

      if (Array.isArray(data) && data.length > 0) {
        const user = data[0];

        localStorage.setItem("user", JSON.stringify(user));
        console.log("Login uğurlu:", user);

        navigate("/");
      } else {
        setError("Email və ya şifrə yanlışdır.");
      }
    } catch (err) {
      console.error(err);
      setError("Serverə qoşulmaq mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#064633] px-6 py-10 md:px-16 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 rounded-[40px] bg-[#063d2e] p-6 md:grid-cols-2 md:p-10 lg:p-12">
       
          <div className="flex items-center justify-center">
            <div className="w-full max-w-sm">
              <div className="mb-6 flex flex-col items-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Jägermeister-Logo.tif/lossy-page1-1200px-Jägermeister-Logo.tif.jpg"
                  alt="Jägermeister"
                  className="h-12 w-auto object-contain"
                />
              </div>

              <h1 className="text-center text-xl md:text-2xl font-extrabold tracking-[0.18em] text-white">
                FINALLY BACK AGAIN!
              </h1>

              {error && (
                <p className="mt-4 rounded-full bg-red-500/20 px-4 py-2 text-center text-xs text-red-200">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-xs text-gray-200">
                    Email<span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-gray-200">
                    Password<span className="text-red-400">*</span>
                  </label>
                  <div className="flex items-center rounded-full border border-white/10 bg-black/20 px-4">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent py-2.5 text-sm text-white outline-none"
                    />
                    <button
                      type="button"
                      className="text-xs text-gray-300 hover:text-white"
                    >
                      
                    </button>
                  </div>
                </div>

                <p className="mt-1 cursor-pointer text-center text-[11px] text-gray-200 underline underline-offset-4">
                  Forgot your password or want to activate your account?
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full rounded-full bg-[#f37930] py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#ff944d] transition disabled:opacity-60"
                >
                  {loading ? "SIGNING IN..." : "SIGN IN"}
                </button>

                <button
                  type="button"
                  className="w-full rounded-full bg-white py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#063d2e] hover:bg-gray-100 transition"
                >
                  GO TO CHECKOUT
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/Register")}
                  className="w-full rounded-full border border-white py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-[#063d2e] transition"
                >
                  SIGN UP
                </button>
              </form>
            </div>
          </div>

          
          <div className="mt-4 md:mt-0">
            <img
              src="https://images.ctfassets.net/lzmdclvz8tzc/7HjmR7XDaivNuJ5Imr7num/8df623d81526e664c1dd5b01b61d8831/Lifestyle_Photography_Premium-US_web.jpg?fm=webp&w=1920&q=75"
              alt="Party"
              className="h-full w-full rounded-[30px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
