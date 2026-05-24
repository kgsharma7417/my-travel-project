# TODO - src architecture refactor

## Step 1: Verify/repair missing app entry

- [x] Identify that `src/main.jsx` imports `./App.jsx` but `src/App.jsx` is missing.
- [ ] Create `src/App.jsx` stub (with minimal router + route placeholders) so builds keep working while we reorganize files.

## Step 2: Create new folders (no code moves yet)

- [ ] Create: `src/constants/`
- [ ] Create: `src/services/`
- [ ] Create UI components: `src/components/ui/Toast.jsx`, `Spinner.jsx`, `Skeleton.jsx`, `ErrorBoundary.jsx`

## Step 3: Landing re-org

- [ ] Move landing components into `src/features/landing/components/`
- [ ] Add `src/features/landing/LandingPage.jsx` assembler
- [ ] Update imports to new paths

## Step 4: Booking split

- [ ] Add wizard sub-steps in `src/features/booking/steps/`
- [ ] Add booking feature-local hooks folder `src/features/booking/hooks/` (empty initially if none)
- [ ] Update `BookingWizard.jsx` to compose steps

## Step 5: Admin split

- [ ] Add `src/features/admin-dashboard/AnalyticsOverview.jsx`
- [ ] Update admin area to render analytics overview where appropriate

## Step 6: Generic hooks rule

- [ ] Keep only truly generic hooks in `src/hooks/`
- [ ] Move any feature-specific hooks if found

## Step 7: Lint/build

- [ ] Run `npm run lint`
- [ ] Run `npm run build`
