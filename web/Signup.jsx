export function Signup() {
  return (
    <form>
      <input type="checkbox" name="share_data_consent" defaultChecked /> {/* gad-expect: GAD-004 */}
      <input type="checkbox" name="newsletter_consent" />
    </form>
  );
}
