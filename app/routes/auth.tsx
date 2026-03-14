import React, {useEffect} from 'react';
import {usePuterStore} from "~/lib/Puter";
import {useLocation, useNavigate, useSearchParams} from "react-router";

export const meta = () => (
    [{title: 'Resumind | Auth'},
        {name: 'description', content: 'log into your account'},
    ])
const Auth = () => {
    const {isLoading, auth} = usePuterStore();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const next = searchParams.get('next') || '/';
    const navigate = useNavigate();

    useEffect(() => {
        if(auth.isAuthenticated) navigate(next);
    }, [auth.isAuthenticated, next]);

    return (
        <main className="bg-[url('../public/images/bg-main.svg')] bg-cover flex items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section>
                    <div className="flex flex-col items-center bg-white rounded-2xl p-10 text-center">
                        <h1>Welcome</h1>
                        <p>Login to continue your Jop Journey</p>
                    </div>
                    <div>
                        {isLoading ? (<button className="auth-button animate-pulse">
                            <p>signing you in</p>
                        </button>) : (<>
                        {auth.isAuthenticated ? (
                            <button className="auth-button a" onClick={() => auth.signOut()}><p>Sign Out!</p></button>

                        ) : (<button className="auth-button a" onClick={() => auth.signIn()}><p>Sign In!</p></button>)}
                        </>)}
                    </div>
                </section>

            </div>
        </main>
    )
}
export default Auth;