export const normalTestCases = [
  {
    name: "Initial Load",
    action: "Open the app in the browser.",
    expected: "First image and description display with fade animation."
  },
  {
    name: "Navigate Forward Once",
    action: "Click the Next button.",
    expected: "Second image and description display with fade animation."
  },
  {
    name: "Navigate Forward Multiple Times",
    action: "Click Next three times.",
    expected: "Fourth image and description display with fade animation."
  }
];

export const edgeTestCases = [
  {
    name: "Wrap From Last to First",
    action: "Navigate to last image, then click Next.",
    expected: "Gallery loops to first image."
  },
  {
    name: "Wrap From First to Last",
    action: "Click Previous on the first image.",
    expected: "Gallery loops to last image."
  },
  {
    name: "Rapid Navigation",
    action: "Click Next repeatedly 10–15 times.",
    expected: "Gallery cycles smoothly with no errors."
  }
];
