// The generated types are ambient (resources/js/types/generated.d.ts), so the page shapes are read by namespace.
type AuthEntryPageData = Splicewire.Beam.Accounts.Data.Pages.AuthEntryPageData;
type ProfilePageData = Splicewire.Beam.Accounts.Data.Pages.ProfilePageData;
type ResetPasswordPageData =
    Splicewire.Beam.Accounts.Data.Pages.ResetPasswordPageData;

const profile: ProfilePageData = {
    entry: null,
    mustVerifyEmail: false,
    status: null,
    // ProfilePageData's defaults: this app does not wire localization 36 yet (Train D finding 6).
    preferredLocale: null,
    supportedLocales: [],
};
const auth: AuthEntryPageData = {
    slug: 'confirm-password',
    entry: null,
    body: null,
};
const reset: ResetPasswordPageData = {
    slug: 'reset-password',
    entry: null,
    body: null,
    email: null,
    token: 'token',
    passwordRules: '',
};
// These must fail even if a generator starts emitting any or loses a nested reference.
// @ts-expect-error profile status is nullable text, not a number
const badStatus: ProfilePageData['status'] = 7;
const badDemo: AuthEntryPageData['demoAccounts'] = [
    // @ts-expect-error demo account links carry string URLs
    { key: 'demo', label: 'Demo', url: 7 },
];

void [profile, auth, reset, badStatus, badDemo];
