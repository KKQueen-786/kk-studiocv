import { useEffect, useRef } from "react";
import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { ClerkProvider, SignIn, SignUp, Show, useClerk } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ResumeProvider } from "@/hooks/use-resume";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Landing from "@/pages/Landing";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import About from "@/pages/About";

const queryClient = new QueryClient();

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
    socialButtonsPlacement: "bottom" as const,
    socialButtonsVariant: "blockButton" as const,
  },
  variables: {
    colorPrimary: "#6366f1",
    colorForeground: "#1e1e2e",
    colorMutedForeground: "#6b7280",
    colorDanger: "#ef4444",
    colorBackground: "#3AAFA9",
    colorInput: "#ffffff",
    colorInputForeground: "#1e1e2e",
    colorNeutral: "#6b7280",
    fontFamily: "'Inter', sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-white border border-black/10 rounded-2xl w-[440px] max-w-full overflow-hidden shadow-2xl",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-[#1e1e2e] font-bold",
    headerSubtitle: "text-[#6b7280]",
    socialButtonsBlockButtonText: "text-[#1e1e2e]",
    formFieldLabel: "text-[#374151]",
    footerActionLink: "text-indigo-600 hover:text-indigo-500",
    footerActionText: "text-[#6b7280]",
    dividerText: "text-[#9ca3af]",
    identityPreviewEditButton: "text-indigo-600",
    formFieldSuccessText: "text-[#0bbf8e]",
    alertText: "text-[#1e1e2e]",
    logoBox: "flex justify-center pt-2",
    logoImage: "w-10 h-10",
    socialButtonsBlockButton: "border-black/10 bg-black/3 hover:bg-black/6 text-[#1e1e2e]",
    formButtonPrimary: "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold",
    formFieldInput: "bg-white border-black/15 text-[#1e1e2e] placeholder:text-[#9ca3af]",
    footerAction: "bg-[#33A8A2] border-t border-black/8",
    dividerLine: "bg-black/10",
    alert: "bg-red-50 border-red-200",
    otpCodeFieldInput: "bg-white border-black/15 text-[#1e1e2e]",
    formFieldRow: "gap-3",
    main: "gap-5",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#0a0a0a] px-4 py-12">
      <div className="w-full flex flex-col items-center gap-8">
        <div className="text-center">
          <p className="text-[#6b5a3e] text-sm mt-2">Sign in to continue building your resume</p>
        </div>
        <SignIn
          routing="path"
          path={`${basePath}/sign-in`}
          signUpUrl={`${basePath}/sign-up`}
          fallbackRedirectUrl={`${basePath}/builder`}
          appearance={clerkAppearance}
        />
      </div>
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#0a0a0a] px-4 py-12">
      <div className="w-full flex flex-col items-center gap-8">
        <div className="text-center">
          <p className="text-[#6b5a3e] text-sm mt-2">Create your account — it's free</p>
        </div>
        <SignUp
          routing="path"
          path={`${basePath}/sign-up`}
          signInUrl={`${basePath}/sign-in`}
          fallbackRedirectUrl={`${basePath}/builder`}
          appearance={clerkAppearance}
        />
      </div>
    </div>
  );
}

function BuilderRoute() {
  return (
    <>
      <Show when="signed-in">
        <Home />
      </Show>
      <Show when="signed-out">
        <Redirect to="/sign-in" />
      </Show>
    </>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: "Welcome back",
            subtitle: "Sign in to your Resume Studio account",
          },
        },
        signUp: {
          start: {
            title: "Create your account",
            subtitle: "Start building your professional resume today",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <ResumeProvider>
          <TooltipProvider>
            <Switch>
              <Route path="/" component={Landing} />
              <Route path="/sign-in/*?" component={SignInPage} />
              <Route path="/sign-up/*?" component={SignUpPage} />
              <Route path="/builder" component={BuilderRoute} />
              <Route path="/privacy-policy" component={PrivacyPolicy} />
              <Route path="/about" component={About} />
              <Route component={NotFound} />
            </Switch>
            <Toaster />
          </TooltipProvider>
        </ResumeProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
