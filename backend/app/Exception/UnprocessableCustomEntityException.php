<?php

namespace App\Exception;

use Exception;

class UnprocessableCustomEntityException extends Exception
{
    protected $code = 422; // Mã trạng thái HTTP
    public function __construct($message = "Unprocessable entity", $code = 422,)
    {
        parent::__construct($message, $code);
    }
}
