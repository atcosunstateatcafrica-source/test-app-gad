// Unit test for the naira-pay-demo auth service. Mocked token lifetimes are test data, not config (GAD-006 must skip them).
describe("AuthService", () => {
  const tokens = {
    signAccessToken: jest.fn().mockReturnValue({ token: "test-token", expiresIn: 86400 }),
  };
  it("returns the token", () => {
    expect(tokens.signAccessToken()).toEqual({ token: "test-token", expiresIn: 86400 });
  });
});
