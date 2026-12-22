using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using System.Text;
using Task4.Models;
using Task4.Services;

namespace Task4.Controllers
{
    [ApiController]
    [Route("api")]
    public class ApiController : Controller 
    {
        private readonly HmacService _hmac;

        public ApiController(HmacService hmac) 
        {
            _hmac = hmac;
        }
        [HttpPost("start")]
        public IActionResult StartRound([FromBody] StartRequest startRequest) 
        {
            if(startRequest.Moves == null || startRequest.Moves.Count<3 || startRequest.Moves.Count % 2 == 0) 
            {
                return BadRequest("Invalid moves");
            }
            var (hmac, roundId) = _hmac.StartRound(startRequest.Moves);

            return Ok(new StartResponse { RoundId = roundId, Hmac = hmac });
        }

        [HttpPost("finish")]
        public IActionResult FinishRound([FromBody] FinishRequest finishRequest) 
        {

            var (key,computerMove,result) = _hmac.FinishRound(finishRequest.RoundId, finishRequest.PlayerMove, finishRequest.Moves);

            if (string.IsNullOrEmpty(key) || string.IsNullOrEmpty(computerMove)) return NotFound("Round not found");

            return Ok(new FinishResponse{ ComputerMove = computerMove, Key = key, Result = result });
        }


        [HttpPost("verify")]
        public IActionResult Verify([FromBody] VerifyRequest verifyRequest)
        {
            if (string.IsNullOrEmpty(verifyRequest.Key) || string.IsNullOrEmpty(verifyRequest.Move) || string.IsNullOrEmpty(verifyRequest.Hmac))
                return BadRequest("Invalid validation request");

            var key = UTF8Encoding.UTF8.GetBytes(verifyRequest.Key);
            var move = UTF8Encoding.UTF8.GetBytes(verifyRequest.Move);

            bool verify = string.Equals(verifyRequest.Hmac, Convert.ToHexStringLower(HMACSHA256.HashData(key, move)),StringComparison.OrdinalIgnoreCase); 

            return Ok(new VerifyResponse {Valid = verify });

        }

    }
}
