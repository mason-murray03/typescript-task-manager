import React from "react";
import { Auth0Provider } from "@auth0/auth0-react";
import type { AppState } from "@auth0/auth0-react";

interface Props {
    children: React.ReactNode
    onRedirectCallback: (appState?: AppState) => void
}

const Auth0ProviderWithNavigation: React.FC<Props> = ({ children, onRedirectCallback }) => {

    const domain = 'dev-hgeezopm8ghep6e7.us.auth0.com'
    const clientId = 'uPl3ahGEPGMeE9xGtkerX57p8hrLIMhx'

    return (
        <Auth0Provider domain={domain} clientId={clientId} authorizationParams={{ redirect_uri: window.location.origin }} onRedirectCallback={onRedirectCallback} >
            {children}
        </Auth0Provider>
    )
}

export default Auth0ProviderWithNavigation