namespace Task4.Models
{
    public class VerifyRequest
    {
        public string Move {  get; set; } = string.Empty;
        public string Key { get; set; } = string.Empty;
        public string Hmac { get; set; } = string.Empty;
    }
}
