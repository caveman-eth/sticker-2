# ENS Sticker Generator - Project Plan

## Background and Motivation

**Project Goal**: Build a web application that generates printable sticker images from ENS profile data.

**User Flow**:
1. User inputs an ENS name (e.g., "0xthrpw.eth")
2. App fetches data from EthFollow API: `https://api.ethfollow.xyz/api/v1/users/{ens}/details`
3. Extract: avatar, header, name, description
4. Generate 2 sticker images:
   - **Image 1**: 500x500px (1x1 square sticker)
   - **Image 2**: 1000x500px (2x1 rectangular sticker)
5. User can download both images for printing on sticker printer

**Tech Stack**:
- Frontend: Next.js 14+ (App Router)
- Styling: Tailwind CSS
- Image Generation: html2canvas
- Deployment: Railway
- API: EthFollow API (no auth required)

---

## Key Challenges and Analysis

### Technical Considerations:
1. **API Integration**: EthFollow API endpoint structure - need to handle ENS name input and replace in URL
2. **Image Quality**: html2canvas needs proper configuration for print-quality output (may need higher DPI)
3. **External Images**: Avatar and header URLs need CORS handling - may need proxy or canvas tainting considerations
4. **Layout Design**: Fixed dimensions mean careful design to fit all elements (avatar, header, name, description) attractively
5. **Error Handling**: Invalid ENS names, API failures, missing data fields
6. **Download Functionality**: Generate downloadable PNG files from canvas
7. **Responsive Design**: Form input should work well on mobile, but image generation is server/client side

### Design Decisions:
- **Image 1 (500x500)**: Profile-focused - large avatar, name, truncated description
- **Image 2 (1000x500)**: Banner style - header background, avatar overlay, name, full description
- Both images should be visually cohesive (same color scheme, typography)
- Need fallbacks for missing avatar/header images

---

## High-level Task Breakdown

### Phase 1: Project Setup
- [ ] **Task 1.1**: Initialize Next.js project with TypeScript and Tailwind CSS
  - Success Criteria: `npm run dev` starts successfully, Tailwind working
  
- [ ] **Task 1.2**: Install dependencies (html2canvas, axios/fetch wrapper if needed)
  - Success Criteria: All packages installed, no vulnerability warnings
  
- [ ] **Task 1.3**: Set up basic project structure (components, lib, types folders)
  - Success Criteria: Clean folder structure with proper organization

### Phase 2: API Integration
- [ ] **Task 2.1**: Create TypeScript types for EthFollow API response
  - Success Criteria: Type definitions match API response structure
  
- [ ] **Task 2.2**: Build API fetch utility function
  - Success Criteria: Function successfully fetches data from API with proper error handling
  
- [ ] **Task 2.3**: Write unit/integration test for API fetch
  - Success Criteria: Test passes with mock data and handles errors correctly

### Phase 3: UI Components
- [ ] **Task 3.1**: Create ENS input form component with validation
  - Success Criteria: Form accepts ENS input, validates format (.eth), shows loading state
  
- [ ] **Task 3.2**: Build preview containers for both sticker sizes
  - Success Criteria: Two divs render at exact dimensions (500x500, 1000x500) with borders for visibility

### Phase 4: Image Generation - Square Sticker (500x500)
- [ ] **Task 4.1**: Design and implement 500x500 sticker layout (HTML/Tailwind)
  - Success Criteria: Layout displays avatar, name, description nicely within bounds
  
- [ ] **Task 4.2**: Implement data binding from API to 500x500 layout
  - Success Criteria: Fetched data populates layout correctly, handles missing fields
  
- [ ] **Task 4.3**: Add html2canvas conversion for 500x500 image
  - Success Criteria: Canvas generates from HTML, image quality is suitable for print

### Phase 5: Image Generation - Rectangular Sticker (1000x500)
- [ ] **Task 5.1**: Design and implement 1000x500 sticker layout (HTML/Tailwind)
  - Success Criteria: Layout displays header, avatar, name, description nicely within bounds
  
- [ ] **Task 5.2**: Implement data binding from API to 1000x500 layout
  - Success Criteria: Fetched data populates layout correctly, handles missing fields
  
- [ ] **Task 5.3**: Add html2canvas conversion for 1000x500 image
  - Success Criteria: Canvas generates from HTML, image quality is suitable for print

### Phase 6: Download Functionality
- [ ] **Task 6.1**: Implement download button for 500x500 image
  - Success Criteria: Clicking downloads PNG file with correct dimensions and filename
  
- [ ] **Task 6.2**: Implement download button for 1000x500 image
  - Success Criteria: Clicking downloads PNG file with correct dimensions and filename
  
- [ ] **Task 6.3**: Add batch download option (both images at once)
  - Success Criteria: Single button downloads both images with appropriate filenames

### Phase 7: Error Handling & UX Polish
- [ ] **Task 7.1**: Add loading states during API fetch
  - Success Criteria: Spinner/skeleton shows while fetching, disappears on complete
  
- [ ] **Task 7.2**: Handle API errors gracefully (invalid ENS, network errors)
  - Success Criteria: User-friendly error messages, doesn't break app
  
- [ ] **Task 7.3**: Add empty state messaging and example ENS names
  - Success Criteria: Clear instructions for first-time users

### Phase 8: Testing & Quality Assurance
- [ ] **Task 8.1**: Test with multiple ENS names (with/without avatars, long descriptions)
  - Success Criteria: All test cases work correctly, no layout breaks
  
- [ ] **Task 8.2**: Verify image quality for printing (check resolution, clarity)
  - Success Criteria: Generated images are sharp enough for sticker printing
  
- [ ] **Task 8.3**: Cross-browser testing (Chrome, Firefox, Safari)
  - Success Criteria: Works consistently across browsers

### Phase 9: Deployment
- [ ] **Task 9.1**: Configure Railway deployment settings
  - Success Criteria: Railway project created, environment configured
  
- [ ] **Task 9.2**: Deploy to Railway and verify functionality
  - Success Criteria: App accessible via Railway URL, all features work in production
  
- [ ] **Task 9.3**: Document any deployment-specific configurations
  - Success Criteria: README includes deployment notes

---

## Project Status Board

### 🎯 Current Sprint: Project Setup
- [ ] Task 1.1: Initialize Next.js project
- [ ] Task 1.2: Install dependencies
- [ ] Task 1.3: Set up project structure

### 📋 Backlog
- All Phase 2-9 tasks

### ✅ Completed
- Planning phase complete
- Requirements gathered
- Technical decisions made

---

## Executor's Feedback or Assistance Requests

*Executor will update this section with progress, blockers, or questions.*

---

## Lessons

### Reusable Information
- **API Endpoint**: `https://api.ethfollow.xyz/api/v1/users/{ens}/details`
- **Image Dimensions**: 500x500px (square), 1000x500px (rectangle)
- **Key Data Fields**: `ens.avatar`, `ens.records.header`, `ens.records.name`, `ens.records.description`

### Fixes & Corrections
*To be updated as executor encounters and solves issues.*

---

## Notes

- Consider adding a gallery of recently generated stickers
- May need to handle very long descriptions with ellipsis or word wrap
- CORS issues with external images may require proxy or conversion strategies
- Print quality may require scale factor >1 for html2canvas (e.g., scale: 2)

